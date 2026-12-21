/** Column of `index` in a grid `width` wide, stored row by row. Works for Cells and for corners. */
export function cellToX(index: number, width: number): number {
  return index % width;
}
