import type { Era } from './Era';

/**
 * In order. Commerce waits until every Settlement has arrived (the last at step 25), so markets
 * serve the whole map rather than the first Settlement alone.
 */
export const ERAS: readonly Era[] = [
  { name: 'Founding', firstStep: 0 },
  { name: 'Commerce', firstStep: 30 },
];
