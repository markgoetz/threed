import { cellToY } from '../../lib/cellToY';

/** Indexes of the four corners of `cell` in the (size + 1)² corner grid. */
export function cellCorners(cell: number, size: number): [number, number, number, number] {
  const first = cell + cellToY(cell, size);
  return [first, first + 1, first + size + 1, first + size + 2];
}
