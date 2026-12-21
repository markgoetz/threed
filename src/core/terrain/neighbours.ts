import { cellToX } from '../../lib/cellToX';

/** Indexes of the Cells sharing an edge with `cell` in a `size`×`size` world. */
export function neighbours(cell: number, size: number): number[] {
  const x = cellToX(cell, size);
  const found: number[] = [];
  if (x > 0) found.push(cell - 1);
  if (x < size - 1) found.push(cell + 1);
  if (cell >= size) found.push(cell - size);
  if (cell < size * (size - 1)) found.push(cell + size);
  return found;
}
