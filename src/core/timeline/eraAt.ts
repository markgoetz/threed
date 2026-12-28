import type { Era } from './Era';

/** The Era of `eras` that a Snapshot step falls in. */
export function eraAt(eras: readonly Era[], step: number): Era {
  const era = [...eras].reverse().find((candidate) => candidate.firstStep <= step) ?? eras[0];
  if (!era) throw new Error('there are no Eras');
  return era;
}
