import { describe, expect, it } from 'vitest';
import { findRoute } from './findRoute';

// A 4×4 world, row-major; cells 5, 6 and 8 are walls.
const open = (cell: number): boolean => ![5, 6, 8].includes(cell);

describe('findRoute', () => {
  it('walks round obstacles to the nearest goal', () => {
    expect(findRoute(4, 4, (c) => c === 7, open)).toEqual([0, 1, 2, 3, 7]);
  });
  it('is empty when the start is already a goal', () => {
    expect(findRoute(4, 0, (c) => c === 0, open)).toEqual([]);
  });
  it('is undefined when the goal cannot be reached', () => {
    expect(findRoute(4, 0, (c) => c === 15, (c) => c < 2)).toBeUndefined();
  });
});
