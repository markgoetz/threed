import type { Era } from './Era';

/**
 * In the order they happen. Start steps are tuned by eye: each Era needs room to show its growth
 * before the next one starts.
 */
export const ERAS: readonly Era[] = [
  { name: 'Founding', startStep: 1 },
  { name: 'Commerce', startStep: 14 },
];
