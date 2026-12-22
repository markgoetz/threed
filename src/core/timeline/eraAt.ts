import type { Era } from './Era';
import { ERAS } from './ERAS';

/** The Era a Snapshot step falls in. */
export function eraAt(step: number): Era {
  const era = [...ERAS].reverse().find((candidate) => candidate.firstStep <= step) ?? ERAS[0];
  if (!era) throw new Error('ERAS is empty');
  return era;
}
