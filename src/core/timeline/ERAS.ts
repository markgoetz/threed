import type { Era } from './Era';

/**
 * In order. Commerce begins at year 50, while later Settlements are still arriving (the last at
 * step 25); each gets its market as it is founded.
 */
export const ERAS: readonly Era[] = [
  { name: 'Founding', firstStep: 0 },
  { name: 'Commerce', firstStep: 10 },
];
