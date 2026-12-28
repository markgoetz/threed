import type { ParamPath } from './ParamPath';

/** Tuned values by path. Only values that differ from the source. */
export type Overrides = Partial<Record<ParamPath, number | string>>;
