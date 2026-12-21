/** Row of `index` in a grid `width` wide, stored row by row. Works for Cells and for corners. */
export function cellToY(index: number, width: number): number {
  return Math.floor(index / width);
}
