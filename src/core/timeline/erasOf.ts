import type { GenerationParams } from '../params/GenerationParams';
import type { Era } from './Era';
import { YEARS_PER_SNAPSHOT } from './YEARS_PER_SNAPSHOT';

/** Every Era in order. */
export function erasOf({ commerce }: GenerationParams): readonly Era[] {
  return [
    { name: 'Founding', firstStep: 0 },
    // A year between two Snapshots takes effect at the later one.
    { name: 'Commerce', firstStep: Math.ceil(commerce.startYear / YEARS_PER_SNAPSHOT) },
  ];
}
