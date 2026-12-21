import type { Era } from './Era';
import { ERAS } from './ERAS';

export function findEra(name: string): Era {
  const era = ERAS.find((candidate) => candidate.name === name);
  if (!era) throw new Error(`No Era named ${name}`);
  return era;
}
